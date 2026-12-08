#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("graf.in");
int n, m, a[101][101], pls[101], mns[101], ctc[101];

void dfsPlus(int x)                     // noduri in care se ajunge din x
{
    pls[x] = 1;
    for (int y = 1; y <= n; y++)
        if (a[x][y] == 1 && pls[y] == 0) dfsPlus(y);
}

void dfsMinus(int x)                    // noduri din care se ajunge in x (graful transpus)
{
    mns[x] = 1;
    for (int y = 1; y <= n; y++)
        if (a[y][x] == 1 && mns[y] == 0) dfsMinus(y);
}

int main()
{
    int x, y, nr = 0;
    fin >> n >> m;
    for (int i = 1; i <= m; i++)
    {
        fin >> x >> y;
        a[x][y] = 1;                    // arc de la x la y
    }
    for (int i = 1; i <= n; i++)
    {
        if (ctc[i] == 0)
        {
            nr++;
            for (int j = 1; j <= n; j++) pls[j] = mns[j] = 0;
            dfsPlus(i);
            dfsMinus(i);
            for (int j = 1; j <= n; j++)
                if (pls[j] && mns[j]) ctc[j] = nr;
        }
    }
    cout << nr << "\n";
    for (int k = 1; k <= nr; k++)
    {
        for (int i = 1; i <= n; i++)
            if (ctc[i] == k) cout << i << " ";
        cout << "\n";
    }
    return 0;
}
