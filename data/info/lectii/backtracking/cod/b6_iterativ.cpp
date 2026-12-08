#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("back.in");
int n, st[10], nr;

int valid(int k)
{
    for (int i = 1; i < k; i++)
        if (st[i] == st[k]) return 0;
    return 1;
}

int main()
{
    fin >> n;                           // 1 <= n <= 7: permutari, varianta cu stiva
    int k = 1;
    st[1] = 0;                          // 0 = "nicio valoare incercata inca" pe nivelul k
    while (k > 0)
    {
        if (st[k] < n)                  // mai exista o valoare de incercat pe nivelul k
        {
            st[k]++;
            if (valid(k))
            {
                if (k == n)             // solutie
                {
                    nr++;
                    for (int i = 1; i <= n; i++) cout << st[i] << " ";
                    cout << "\n";
                }
                else
                {
                    k++;                // coboram pe nivelul urmator
                    st[k] = 0;
                }
            }
        }
        else
            k--;                        // nivel epuizat: revenire
    }
    cout << "total: " << nr << "\n";
    return 0;
}
