#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("back.in");
int n, S, x[10], tip, nr;

int valid(int k)
{
    if (k == 1 && x[1] == 0) return 0;  // primul element nu poate fi 0
    if (tip == 2 && k > 1 && x[k] % 2 == x[k - 1] % 2) return 0;   // cifre alaturate de paritati diferite
    if (tip == 1)                       // suma partiala nu depaseste S
    {
        int s = 0;
        for (int i = 1; i <= k; i++) s += x[i];
        if (s > S) return 0;
    }
    return 1;
}

int solutie(int k)
{
    if (k < n) return 0;
    if (tip == 1)
    {
        int s = 0;
        for (int i = 1; i <= n; i++) s += x[i];
        return s == S;
    }
    return 1;
}

void back(int k)
{
    for (int v = 0; v <= 5; v++)
    {
        x[k] = v;
        if (valid(k))
        {
            if (solutie(k))
            {
                nr++;
                for (int i = 1; i <= n; i++) cout << x[i];
                cout << "\n";
            }
            else if (k < n) back(k + 1);
        }
    }
}

int main()
{
    fin >> n >> S;                      // 1 <= n <= 5; cifre din {0,...,5}, prima cifra nenula
    cout << "suma:\n";
    tip = 1;
    back(1);
    cout << "total: " << nr << "\n";
    nr = 0;
    tip = 2;
    cout << "paritate:\n";
    back(1);
    cout << "total: " << nr << "\n";
    return 0;
}
